import { useAlert } from "./useAlert";
import { z } from "zod";

export const useValidation = () => {
  const { showWarning } = useAlert();

  const validate = <T>(schema: z.ZodSchema<T>, data: unknown): boolean => {
    const result = schema.safeParse(data);

    if (!result.success) {
      const errors = result.error.issues?.map((err) => `• ${err.message}`) || ["검증 오류가 발생했습니다."];
      showWarning(errors.join("<br/>"));
      return false;
    }

    return true;
  };

  return { validate };
};
