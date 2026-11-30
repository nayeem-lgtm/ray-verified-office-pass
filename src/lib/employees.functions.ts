import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { findEmployee } from "./employees.server";

export const lookupEmployee = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ employeeId: z.string().trim().min(1).max(40) }).parse(d))
  .handler(async ({ data }) => {
    const emp = findEmployee(data.employeeId);
    if (!emp) return { found: false as const };
    const issued = emp.issued;
    return { found: true as const, employee: emp, issued, verificationCode: `VO-${emp.id.replace(/\W/g, "")}-${issued.replace(/-/g, "")}` };
  });
