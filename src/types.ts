/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ExerciseType {
  MULTIPLE_CHOICE = "multiple-choice",
  LINUX_TERMINAL = "linux-terminal",
  NETWORK_SUBNETTING = "network-subnetting",
  TEXT_AI = "text-ai"
}

export interface MultipleChoiceQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface TerminalChallenge {
  description: string;
  initialDirectory: string;
  initialFiles: Record<string, string>; // filename -> content
  helpText: string;
  expectedState: {
    cwd?: string;
    filesCreated?: Record<string, string>; // filename -> substring that must be contained
    filesDeleted?: string[];
    commandRun?: string; // command substring
    fileContentRegex?: Record<string, string>; // filename -> regex
  };
  successMessage: string;
}

export interface SubnettingChallenge {
  ipAddress: string;
  cidr: number;
  questionType: 'network-address' | 'broadcast-address' | 'first-usable' | 'last-usable' | 'num-hosts';
  questionText: string;
  correctAnswer: string; // e.g. "192.168.1.0" or "254"
  explanation: string;
}

export interface TextAIChallenge {
  question: string;
  sampleAnswer: string;
  systemPrompt: string;
}

export interface Exercise {
  id: string;
  title: string;
  type: ExerciseType;
  xpReward: number;
  // Payload based on type
  multipleChoice?: MultipleChoiceQuestion;
  terminal?: TerminalChallenge;
  subnetting?: SubnettingChallenge;
  textAI?: TextAIChallenge;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  contentMarkdown: string;
  exercises: Exercise[];
}

export interface TopicModule {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  isCustom?: boolean; // created by user
  lessons: Lesson[];
}

export interface UserProgress {
  completedLessons: string[]; // lessonIds
  completedExercises: string[]; // exerciseIds
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
}

export interface Settings {
  ollamaUrl: string;
  selectedOllamaModel: string;
  useOllamaForAI: boolean;
  availableModels: string[];
  userName: string;
}

export interface ProjectProposal {
  title: string;
  department: string;
  startDate: string;
  endDate: string;
  targetGroup: string;
  problemDescription: string;
  projectObjectives: string;
  projectPhasen: {
    phaseName: string;
    hoursAllocated: number;
    description: string;
  }[];
  hardwareRequirements: string;
  documentationOutline: string;
}
