package service

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"strings"
	"testing"

	"github.com/resend/resend-go/v2"
)

func captureStdout(t *testing.T, fn func()) string {
	t.Helper()
	orig := os.Stdout
	r, w, err := os.Pipe()
	if err != nil {
		t.Fatalf("os.Pipe: %v", err)
	}
	os.Stdout = w
	defer func() { os.Stdout = orig }()

	fn()

	_ = w.Close()
	var buf bytes.Buffer
	_, _ = io.Copy(&buf, r)
	_ = r.Close()
	return buf.String()
}

// TestSendVerificationCodePreservesSelfHostLogFallback ensures that when
// neither SMTP nor Resend is configured (documented Docker/Helm self-host
// first-login path, where APP_ENV defaults to production), generated codes are
// still printed to stdout so operators can sign in.
func TestSendVerificationCodePreservesSelfHostLogFallback(t *testing.T) {
	t.Setenv("RESEND_API_KEY", "")
	t.Setenv("SMTP_HOST", "")

	const code = "739204"
	for _, appEnv := range []string{"", "production", "development"} {
		t.Run("app_env="+appEnv, func(t *testing.T) {
			t.Setenv("APP_ENV", appEnv)
			svc := NewEmailService()

			var sendErr error
			out := captureStdout(t, func() {
				sendErr = svc.SendVerificationCode("user@example.com", code)
			})
			if sendErr != nil {
				t.Fatalf("SendVerificationCode(APP_ENV=%q) = %v, want nil", appEnv, sendErr)
			}
			if !strings.Contains(out, code) {
				t.Fatalf("expected stdout fallback to include code for APP_ENV=%q, got %q", appEnv, out)
			}
		})
	}
}

// TestSendVerificationCodeNeverLogsCodeWhenSMTPConfigured confirms that when an
// email backend is configured (as in production), SendVerificationCode neither
// prints the code to stdout nor leaks it in returned delivery errors.
func TestSendVerificationCodeNeverLogsCodeWhenSMTPConfigured(t *testing.T) {
	t.Setenv("RESEND_API_KEY", "")
	t.Setenv("SMTP_HOST", "127.0.0.1")
	t.Setenv("SMTP_PORT", "1")
	t.Setenv("SMTP_FROM_EMAIL", "noreply@example.com")
	t.Setenv("APP_ENV", "production")

	const secretCode = "841926"
	svc := NewEmailService()

	var sendErr error
	out := captureStdout(t, func() {
		sendErr = svc.SendVerificationCode("user@example.com", secretCode)
	})
	if sendErr == nil {
		t.Fatal("expected dial error against closed SMTP port")
	}
	if strings.Contains(out, secretCode) {
		t.Fatalf("stdout leaked verification code when SMTP is configured: %q", out)
	}
	if strings.Contains(sendErr.Error(), secretCode) {
		t.Fatalf("error message leaked verification code: %q", sendErr.Error())
	}
}

func TestVerificationEmailBrandOnResend(t *testing.T) {
	var message resend.SendEmailRequest
	endpoint := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if err := json.NewDecoder(r.Body).Decode(&message); err != nil {
			t.Error(err)
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = io.WriteString(w, `{"id":"test"}`)
	}))
	defer endpoint.Close()
	client := resend.NewClient("test-only")
	client.BaseURL, _ = url.Parse(endpoint.URL + "/")
	svc := &EmailService{client: client, fromEmail: "noreply@agenticmerx.cn"}
	if err := svc.SendVerificationCode("user@example.com", "123456"); err != nil {
		t.Fatal(err)
	}
	if message.Subject != "电商智能运营工作台登录验证码" || message.From != svc.fromEmail ||
		!strings.Contains(message.Html, "123456") || !strings.Contains(message.Html, "10 分钟") ||
		strings.Contains(strings.ToLower(message.Html), "multica") {
		t.Error("unexpected verification email content")
	}
}
