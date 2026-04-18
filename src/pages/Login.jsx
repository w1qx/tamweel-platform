import { LoginPage } from "../components/ui/login.jsx";
import { signInWithGoogle } from "../lib/firebase";
import { toast } from "../lib/toast";

const Login = () => {
  const handleLogin = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("Login submitted:", data);
    toast.success("تم إرسال الطلب", "راجع وحدة التحكم (Console) للتفاصيل.");
  };

  const handleGoogleLogin = async () => {
    try {
      const user = await signInWithGoogle();
      console.log("Logged in user:", user);
      toast.success("تم تسجيل الدخول", `مرحباً بك، ${user.displayName || 'مستخدم جديد'}`);
      
      setTimeout(() => {
        window.location.hash = "home"; 
      }, 1500);
    } catch (error) {
      console.error("Google Login Error:", error);
      toast.error("فشل تسجيل الدخول", "تأكد من إعداد نطاق الـ Auth في Firebase.");
    }
  };

  const handleAppleLogin = () => {
    toast.info("تسجيل الدخول", "المتابعة باستخدام Apple قيد التطوير");
  };
  
  const handleResetPassword = () => {
    toast.info("إعادة تعيين", "تم إرسال تعليمات إعادة تعيين كلمة المرور");
  };

  const handleCreateAccount = () => {
    window.location.hash = "register";
  };

  return (
    <LoginPage
      onLogin={handleLogin}
      onGoogleLogin={handleGoogleLogin}
      onAppleLogin={handleAppleLogin}
      onResetPassword={handleResetPassword}
      onCreateAccount={handleCreateAccount}
      heroImageSrc="/signin-hero.png" 
    />
  );
};

export default Login;
