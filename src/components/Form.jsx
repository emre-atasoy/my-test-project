import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAxios from "../useAxios";
import { useNavigate } from "react-router-dom";
import useLocalStorage from "../useLocaleStroage";

const initial = {firstName:"",email:"",password:""};
function Form({isDarkMode,setIsDarkMode}) {
    const {register,handleSubmit, formState:{errors} } = useForm({defaultValues:initial,
        mode:"all",
})
const [user,setUser] = useLocalStorage("user" , {});
const {login,token,loading,error} = useAxios();
const navigate = useNavigate();
const FormSubmit = async (data) => {
  const t = await login(data.email, data.password);
  if (t) {
    toast.dark(`Başarıyla giriş yaptınız, ${data.firstName}`);
    setUser(data);
    navigate("/profile", { state: { user: data} });
  } else {
    toast.error("Email veya şifre yanlış!");
  }
};


return (
<div className="max-w-xl m-auto">
        <button
type="button"
className={`border-2 p-2 rounded mt-13 cursor-pointer ${
    isDarkMode ? 'bg-[#4d331a] text-black border-black' : 'bg-white text-black border-gray-300'
  }`}
onClick={() => setIsDarkMode(prev => !prev)}
>
    {isDarkMode ? "Dark Mod" : "Light Mode"}
</button>

 <h1 className="text-3xl font-bold text-[#966436] mb-8 pt-8">Hoşgeldin!</h1>
    <form onSubmit={handleSubmit(FormSubmit)} className="flex flex-col gap-4">
<div className="flex flex-col">
    <label htmlFor="firstName">Ad: </label>
        <input
        className="border-4 border-solid p-2"
        type="text"
        id="firstName"
        name="firstName"
        {...register("firstName", {
            required:"Bu alan boş bırakılamaz",
            minLength: {
                value:3,
                message: "Ad en az 3 karakterden oluşmalı"
            },
        })}
        placeholder="Adını gir..."
        />
        {errors.firstName && (
            <p style={{color:"pink"}}>{errors.firstName.message}</p>
        )}
</div>
<div className="flex flex-col">
    <label htmlFor="email">Email: </label>
    <input
    className="border-4 border-solid p-2"
    type="email"
    id="email"
    name="email"
    {...register("email",{
        required:"E-posta alanı boş olamaz!", pattern:{
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message:"Geçerli bir e-posta adresi girin..",
        }
    })}
    placeholder="E-posta adresini gir..."
    />
    {errors.email && (
        <p style={{color:"yellow"}}>{errors.email.message}</p>
    )}
</div>
<div className="flex flex-col">
<label htmlFor="password">Password:</label>
<input
className="border-4 border-solid p-2"
type="password"
id="password"
name="password"
{...register("password",{ required:"Şifre alanı boş bırakılamaz",minLength:{
    value:6,
    message:"Şifre en az 6 karakter içermeli!"
}

})}
placeholder="Şifreni gir..."
/>
{errors.password && (
    <p style={{color:"green"}}>{errors.password.message}</p>
)}
</div>
<button
type="submit"
style={{
    padding:"8px 16px",
    background:"#4d331a",
    color:"black",
    border:"none",
    cursor:"pointer"
}}
>
    Giriş Yap
</button>

    </form>

</div>
)
}
export default Form;