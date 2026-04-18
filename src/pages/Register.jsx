import { RegisterPage } from "../components/ui/register.jsx";
import { signInWithGoogle } from "../lib/firebase";
import { toast } from "../lib/toast";

const Register = () => {
  const handleRegister = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("Registration submitted:", data);
    toast.success("شكراً لانضمامك", "تم استلام طلب إنشاء الحساب بنجاح.");
  };

  const handleGoogleRegister = async () => {
    try {
      const user = await signInWithGoogle();
      toast.success("تم التسجيل عبر Google", `مرحباً بك، ${user.displayName}`);
      setTimeout(() => { window.location.hash = "home"; }, 1500);
    } catch (error) {
      toast.error("فشل التسجيل", "يرجى المحاولة لاحقاً.");
    }
  };

  const handleAppleRegister = () => {
    toast.info("التسجيل عبر Apple", "هذه الخدمة قيد التطوير حالياً.");
  };

  const handleLoginClick = () => {
    window.location.hash = "login";
  };

  return (
    <RegisterPage
      onRegister={handleRegister}
      onGoogleRegister={handleGoogleRegister}
      onAppleRegister={handleAppleRegister}
      onLoginClick={handleLoginClick}
    />
  );
};

export default Register;
