import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@radix-ui/react-label"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { z } from "zod"
import { useForm } from "react-hook-form"
import {
  zodResolver
}from "@hookform/resolvers/zod"
import { useAuthStore } from "@/stores/useAuthStore"
import { useNavigate } from "react-router"

const signUpChema = z.object({
  firstname: z.string().min(1, "Tên bắt buộc phải có"),
  lastname: z.string().min(1, "Họ bắt buộc phải có"),
  username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 kí tự"),
  email: z.email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 3 kí tự"),

})

type SignUpFormValue = z.infer<typeof signUpChema>

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const {signUp} = useAuthStore()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignUpFormValue>({
    resolver: zodResolver(signUpChema)
  })

  const onSubmit = async (data: SignUpFormValue) => {
    // Gọi backend để đăng ký
    const { firstname, lastname, username, email, password } = data
    await signUp(username, password, email, firstname, lastname);
    navigate("/signin")
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 border-border">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-3">
              
              {/* header - logo */}
              <a href="/" className={"flex flex-col items-center text-center gap-2"}>
                <img src="/logo.svg" alt="logo" />
              </a>
              <h1 className="text-2xl font-bold">Tạo tài khoản với Moji</h1>
              <p className="text-muted-foreground text-balance">Chào mừng bạn! Hãy đăng ký để bắt đầu</p>
              {/* họ & tên */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2 ">
                  <Label htmlFor="lastname" className="block text-sm text-black font-bold">
                    Họ
                  </Label>
                  <Input type="text" id="lastname" {...register("lastname")} />
                  {errors.lastname && (<p className="text-destructive text-sm">{ errors.lastname.message}</p>)}

                </div>
                <div className="space-y-2 ">
                  <Label htmlFor="firstname" className="block text-sm text-black font-bold">
                    Tên
                  </Label>
                  <Input type="text" id="firstname" {...register("firstname")} />
                  {errors.firstname && (<p className="text-destructive text-sm">{ errors.firstname.message}</p>)}

                </div>
              </div>
              

              {/* tên đăng nhập */}
              <div className="flex flex-col gap-3">
                  <Label htmlFor="username" className="block text-sm text-black font-bold">
                    Tên đăng nhập
                  </Label>
                <Input type="text" id="username" placeholder="moji" {...register("username")} />
                {errors.username && (<p className="text-destructive text-sm">{ errors.username.message}</p>)}

              </div>

              {/* email */}
              <div className="flex flex-col gap-3">
                  <Label htmlFor="email" className="block text-sm text-black font-bold">
                    Thư điện tử
                  </Label>
                <Input type="email" id="email" placeholder="m@example.com" {...register("email")} />
                {errors.email && (<p className="text-destructive text-sm">{ errors.email.message}</p>)}
              </div>

              {/* mật khẩu */}
              <div className="flex flex-col gap-3">
                  <Label htmlFor="password" className="block text-sm text-black font-bold">
                    Mật khẩu
                  </Label>
                <Input type="password" id="password" {...register("password")} />
                {errors.password && (<p className="text-destructive text-sm">{ errors.password.message}</p>)}
              </div>

              {/* nút đăng ký */}
              <Button className="w-full" type="submit" disabled={isSubmitting}>
                Tạo tài khoản
              </Button>

              {/* Chuyển hướng đến đăng nhập */}
              <div className="text-center text-sm">
                Đã có tài khoản? {" "} <a href="/signin" className="underline underline-offset-4">Đăng nhập</a>
              </div>
            </div>
          </form>
          <div className="bg-muted relative hidden md:block">
            <img
              src="/placeholderSignUp.png"
              alt="Image"
              className="absolute top-1/2 -translate-y-1/2 object-cover"
            />
          </div>
        </CardContent>
      </Card>
      <div className="text-xs text-balance px-6 text-center *:[a]:hover:text-primary text-muted-foreground *:[a]:underline *:[a]:underline-offset-4">
        Bằng cách tiếp tục, bạn đồng ý với <a href="#">Điều khoản dịch vụ</a>{" "}
        và <a href="#">Chính sách bảo mật</a> của chúng tôi.
      </div>
    </div>
  )
}
