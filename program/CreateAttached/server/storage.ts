import { 
  employees, 
  payments,
  type Employee, 
  type InsertEmployee,
  type UpdateEmployee,
  type Payment,
  type InsertPayment,
  type UpdatePayment
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Employees
  getEmployees(): Promise<Employee[]>;
  getEmployee(id: number): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: number, employee: UpdateEmployee): Promise<Employee | undefined>;
  deleteEmployee(id: number): Promise<boolean>;

  // Payments
  getPayments(): Promise<Payment[]>;
  getPayment(id: number): Promise<Payment | undefined>;
  getPaymentsByEmployee(employeeId: number): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: number, payment: UpdatePayment): Promise<Payment | undefined>;
  deletePayment(id: number): Promise<boolean>;

  // Dashboard stats
  getDashboardStats(): Promise<{
    totalEmployees: number;
    activeEmployees: number;
    totalPayments: number;
    pendingPayments: number;
    pendingAmount: number;
    paidThisMonth: number;
    totalPayroll: number;
  }>;

  // Reports
  getPaymentsByPeriod(year: number, month?: number): Promise<Payment[]>;
}

export class DatabaseStorage implements IStorage {
  // Employees
  async getEmployees(): Promise<Employee[]> {
    return await db.select().from(employees).orderBy(desc(employees.createdAt));
  }

  async getEmployee(id: number): Promise<Employee | undefined> {
    const [employee] = await db.select().from(employees).where(eq(employees.id, id));
    return employee || undefined;
  }

  async createEmployee(insertEmployee: InsertEmployee): Promise<Employee> {
    const [employee] = await db
      .insert(employees)
      .values(insertEmployee)
      .returning();
    return employee;
  }

  async updateEmployee(id: number, updateEmployee: UpdateEmployee): Promise<Employee | undefined> {
    const [employee] = await db
      .update(employees)
      .set(updateEmployee)
      .where(eq(employees.id, id))
      .returning();
    return employee || undefined;
  }

  async deleteEmployee(id: number): Promise<boolean> {
    const result = await db.delete(employees).where(eq(employees.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Payments
  async getPayments(): Promise<Payment[]> {
    return await db.select().from(payments).orderBy(desc(payments.createdAt));
  }

  async getPayment(id: number): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment || undefined;
  }

  async getPaymentsByEmployee(employeeId: number): Promise<Payment[]> {
    return await db
      .select()
      .from(payments)
      .where(eq(payments.employeeId, employeeId))
      .orderBy(desc(payments.paymentDate));
  }

  async createPayment(insertPayment: InsertPayment): Promise<Payment> {
    const [payment] = await db
      .insert(payments)
      .values(insertPayment)
      .returning();
    return payment;
  }

  async updatePayment(id: number, updatePayment: UpdatePayment): Promise<Payment | undefined> {
    const [payment] = await db
      .update(payments)
      .set(updatePayment)
      .where(eq(payments.id, id))
      .returning();
    return payment || undefined;
  }

  async deletePayment(id: number): Promise<boolean> {
    const result = await db.delete(payments).where(eq(payments.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Dashboard stats
  async getDashboardStats() {
    const allEmployees = await this.getEmployees();
    const allPayments = await this.getPayments();
    
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return {
      totalEmployees: allEmployees.length,
      activeEmployees: allEmployees.filter(e => e.status === "active").length,
      totalPayments: allPayments.length,
      pendingPayments: allPayments.filter(p => p.status === "pending").length,
      pendingAmount: allPayments
        .filter(p => p.status === "pending")
        .reduce((sum, p) => sum + Number(p.amount), 0),
      paidThisMonth: allPayments
        .filter(p => {
          const paymentDate = new Date(p.paymentDate);
          return p.status === "paid" && 
                 paymentDate.getMonth() === currentMonth &&
                 paymentDate.getFullYear() === currentYear;
        })
        .reduce((sum, p) => sum + Number(p.amount), 0),
      totalPayroll: allEmployees.reduce((sum, e) => sum + Number(e.salary), 0),
    };
  }

  // Reports
  async getPaymentsByPeriod(year: number, month?: number): Promise<Payment[]> {
    const allPayments = await this.getPayments();
    
    return allPayments.filter(payment => {
      const paymentDate = new Date(payment.paymentDate);
      const matchesYear = paymentDate.getFullYear() === year;
      const matchesMonth = month === undefined || paymentDate.getMonth() + 1 === month;
      return matchesYear && matchesMonth;
    });
  }
}

export const storage = new DatabaseStorage();
