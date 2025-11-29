export enum MessageSender {
  User = 'user',
  AI = 'ai',
  System = 'system'
}

export interface Message {
  id: string;
  text: string;
  sender: MessageSender;
  timestamp: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  autonomyLevel: number; // 1-10, how much help did they need?
  feedback: string;
}

export interface MentorScenario {
  title: string;
  situation: string;
  advice: string;
}

export enum ViewState {
  Dashboard = 'dashboard',
  RubberDuck = 'rubber-duck', // The AI technical gatekeeper
  MentorCoach = 'mentor-coach', // Advice for the mentor
  TaskManager = 'task-manager'
}