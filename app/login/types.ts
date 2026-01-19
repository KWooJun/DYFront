//api 응답 타입 설정
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "이메일은 필수입니다."),
  password: z.string().min(1, "비밀번호는 필수입니다."),
});

export type LoginFormData = z.infer<typeof loginSchema>;
