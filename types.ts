export enum GoalCategory {
    HEALTH = "Saúde",
    FINANCE = "Finanças",
    CAREER = "Carreira",
    PERSONAL = "Pessoal",
    EDUCATION = "Educação",
    OTHER = "Outro",
}

export interface Goal {
    id: number;
    title: string;
    description?: string;
    due_date?: string;
    category: GoalCategory;
    is_completed: boolean;
    created_at: string;
}

export interface Habit {
    id: number;
    name: string;
    description?: string;
    frequency: 'daily' | 'weekly' | 'monthly';
    is_completed_today: boolean;
    created_at: string;
    goalId?: number;
    streak: number;
    last_completed_at: string | null;
}
