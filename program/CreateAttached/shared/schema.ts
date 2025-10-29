import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric, timestamp, integer, serial } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Employees table
export const employees = pgTable("employees", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  cpf: varchar("cpf", { length: 14 }).notNull().unique(),
  email: text("email").notNull(),
  phone: varchar("phone", { length: 20 }),
  position: text("position").notNull(),
  salary: numeric("salary", { precision: 10, scale: 2 }).notNull(),
  hireDate: timestamp("hire_date").notNull().defaultNow(),
  department: text("department"),
  bankName: text("bank_name"),
  bankBranch: varchar("bank_branch", { length: 10 }),
  bankAccount: varchar("bank_account", { length: 20 }),
  accountType: varchar("account_type", { length: 20 }),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Payments table
export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  employeeId: integer("employee_id").notNull().references(() => employees.id, { onDelete: "cascade" }),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  paymentDate: timestamp("payment_date").notNull(),
  paymentType: varchar("payment_type", { length: 50 }).notNull(),
  paymentMethod: varchar("payment_method", { length: 50 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  reference: text("reference"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Relations
export const employeesRelations = relations(employees, ({ many }) => ({
  payments: many(payments),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  employee: one(employees, {
    fields: [payments.employeeId],
    references: [employees.id],
  }),
}));

// Insert schemas
export const insertEmployeeSchema = createInsertSchema(employees, {
  email: z.string().email("Email inválido"),
  cpf: z.string().min(11, "CPF deve ter pelo menos 11 caracteres"),
  salary: z.string().or(z.number()).transform(val => String(val)),
  name: z.string().min(1, "Nome é obrigatório"),
  position: z.string().min(1, "Cargo é obrigatório"),
  hireDate: z.coerce.date().optional(),
}).omit({
  id: true,
  createdAt: true,
});

export const updateEmployeeSchema = insertEmployeeSchema.partial();

export const insertPaymentSchema = createInsertSchema(payments, {
  amount: z.string().or(z.number()).transform(val => String(val)),
  employeeId: z.number().min(1, "Funcionário é obrigatório"),
  paymentType: z.string().min(1, "Tipo de pagamento é obrigatório"),
  paymentMethod: z.string().min(1, "Método de pagamento é obrigatório"),
}).omit({
  id: true,
  createdAt: true,
});

export const updatePaymentSchema = insertPaymentSchema.partial();

// Types
export type Employee = typeof employees.$inferSelect;
export type InsertEmployee = z.infer<typeof insertEmployeeSchema>;
export type UpdateEmployee = z.infer<typeof updateEmployeeSchema>;

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;
export type UpdatePayment = z.infer<typeof updatePaymentSchema>;

// Extended types for joins
export type EmployeeWithPayments = Employee & {
  payments: Payment[];
};

export type PaymentWithEmployee = Payment & {
  employee: Employee;
};
