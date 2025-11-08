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

const signInChema = z.object({
  username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 kí tự"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 kí tự"),
})

type SignInFormValue = z.infer<typeof signInChema>


export function SignInForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const navigate = useNavigate()
  const { signIn } = useAuthStore();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignInFormValue>({
      resolver: zodResolver(signInChema)
    })
  
  const onSubmit = async (data: SignInFormValue) => {
    // Gọi backend để đăng nhập
    const { username, password } = data 
    await signIn(username, password)
    navigate("/")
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
              <h1 className="text-2xl font-bold">Chào mừng quay lại</h1>
              <p className="text-muted-foreground text-balance">Đăng nhập bằng tài khoản Moji của bạn</p>

              {/* tên đăng nhập */}
              <div className="flex flex-col gap-3">
                  <Label htmlFor="username" className="block text-sm text-black font-bold">
                    Tên đăng nhập
                  </Label>
                <Input type="text" id="username" placeholder="moji" {...register("username")} />
                {errors.username && (<p className="text-destructive text-sm">{ errors.username.message}</p>)}

              </div>

              {/* mật khẩu */}
              <div className="flex flex-col gap-3">
                  <Label htmlFor="password" className="block text-sm text-black font-bold">
                    Mật khẩu
                  </Label>
                <Input type="password" id="password" {...register("password")} />
                {errors.password && (<p className="text-destructive text-sm">{ errors.password.message}</p>)}
              </div>

              {/* nút đăng nhập */}
              <Button className="w-full" type="submit" disabled={isSubmitting}>
                Đăng nhập
              </Button>

              {/* Chuyển hướng đến đăng nhập */}
              <div className="text-center text-sm">
                Đã chưa có tài khoản? {" "} <a href="/signup" className="underline underline-offset-4">Tạo tài khoản</a>
              </div>
            </div>
          </form>
          <div className="bg-muted relative hidden md:block">
            <img
              src="/placeholder.png"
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
