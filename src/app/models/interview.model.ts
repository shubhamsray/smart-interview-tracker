export interface Interview {
  id: number;
  company: string;
  role: string;
  date: string;
  status: string;
  editing?: boolean;
  backup?: Interview; // 🔥 REQUIRED
}
