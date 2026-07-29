"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.otpTemplate = void 0;
const otpTemplate = (otp, firstname, subject) => `
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="utf-8">
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f9f9f9;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 8px 15px rgba(0,0,0,0.05);
      padding: 40px;
      text-align: center;
      direction: rtl;
    }
    .logo {
      font-size: 30px;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 25px;
    }
    .logo span {
      color: #3b82f6;
    }
    .greeting {
      font-size: 22px;
      color: #1e293b;
      margin-bottom: 15px;
      font-weight: bold;
    }
    .message {
      font-size: 16px;
      color: #475569;
      line-height: 1.6;
      margin-bottom: 30px;
    }
    .otp-code {
      display: inline-block;
      font-size: 36px;
      font-weight: 900;
      color: #ffffff;
      background: linear-gradient(135deg, #3b82f6, #2563eb);
      padding: 15px 40px;
      border-radius: 8px;
      letter-spacing: 8px;
      margin-bottom: 30px;
      box-shadow: 0 4px 10px rgba(59, 130, 246, 0.3);
    }
    .footer {
      font-size: 14px;
      color: #94a3b8;
      border-top: 1px solid #e2e8f0;
      padding-top: 25px;
      margin-top: 20px;
    }
    .warning {
      color: #ef4444;
      font-size: 13px;
      margin-top: 15px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="logo">Sara<span>7a</span></div>
    <div class="greeting">أهلاً بك، ${firstname}!</div>
    <div class="message">
      شكراً لانضمامك إلى منصة صراحة. لإكمال عملية التسجيل وتوثيق بريدك الإلكتروني، يرجى استخدام رمز التحقق (OTP) أدناه:
    </div>
    
    <div class="otp-code">${otp}</div>
    
    <div class="message" style="font-size: 14px;">
      هذا الرمز صالح لمدة قصيرة للاستخدام مرة واحدة.<br>
      إذا لم تقم بطلب هذا الرمز، يُرجى تجاهل هذه الرسالة ولا تقم بمشاركتها مع أي شخص.
    </div>
    
    <div class="footer">
      مع خالص التحيات،<br>
      <strong>فريق عمل صراحة</strong>
      <div class="warning">يرجى عدم الرد على هذا البريد لأنه مُرسل تلقائياً.</div>
    </div>
  </div>
</body>
</html>
`;
exports.otpTemplate = otpTemplate;
