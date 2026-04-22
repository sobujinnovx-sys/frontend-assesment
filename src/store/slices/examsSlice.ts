import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Exam, ExamAttempt } from "@/types/exam";

interface ExamsState {
  exams: Exam[];
  attempts: ExamAttempt[];
}

const initialState: ExamsState = {
  exams: [
    {
      id: "html-css-01",
      title: "HTML & CSS Fundamentals",
      description: "Core markup, semantic structure, and modern styling basics.",
      durationMinutes: 20,
      questions: [
        {
          id: "q1",
          prompt: "Which HTML tag is the most semantic choice for a site navigation block?",
          correctOptionId: "a",
          options: [
            { id: "a", text: "<nav>" },
            { id: "b", text: "<div>" },
            { id: "c", text: "<section>" },
            { id: "d", text: "<aside>" },
          ],
        },
        {
          id: "q2",
          prompt: "Which CSS unit scales with the root element font size?",
          correctOptionId: "c",
          options: [
            { id: "a", text: "px" },
            { id: "b", text: "%" },
            { id: "c", text: "rem" },
            { id: "d", text: "vw" },
          ],
        },
        {
          id: "q3",
          prompt: "What does Tailwind's `md:` prefix represent?",
          correctOptionId: "b",
          options: [
            { id: "a", text: "Dark mode" },
            { id: "b", text: "A minimum viewport breakpoint" },
            { id: "c", text: "A margin utility" },
            { id: "d", text: "A media query reset" },
          ],
        },
      ],
    },
    {
      id: "react-redux-01",
      title: "React + Redux Essentials",
      description: "Component state, global state, and predictable data flow.",
      durationMinutes: 25,
      questions: [
        {
          id: "q1",
          prompt: "Which hook reads Redux state in a React component?",
          correctOptionId: "d",
          options: [
            { id: "a", text: "useDispatch" },
            { id: "b", text: "useReducer" },
            { id: "c", text: "useContext" },
            { id: "d", text: "useSelector" },
          ],
        },
        {
          id: "q2",
          prompt: "What is the main purpose of Redux Toolkit's `createSlice`?",
          correctOptionId: "a",
          options: [
            { id: "a", text: "Define reducers and actions together" },
            { id: "b", text: "Render React components" },
            { id: "c", text: "Fetch data from APIs" },
            { id: "d", text: "Style components" },
          ],
        },
        {
          id: "q3",
          prompt: "Dispatching an action in Redux primarily does what?",
          correctOptionId: "c",
          options: [
            { id: "a", text: "Directly mutates all components" },
            { id: "b", text: "Refreshes the browser" },
            { id: "c", text: "Triggers state transition through reducers" },
            { id: "d", text: "Creates a new route" },
          ],
        },
      ],
    },
  ],
  attempts: [],
};

const examsSlice = createSlice({
  name: "exams",
  initialState,
  reducers: {
    submitExam: (
      state,
      action: PayloadAction<{
        attemptId: string;
        examId: string;
        userEmail: string;
        answers: Record<string, string>;
      }>
    ) => {
      const { attemptId, examId, userEmail, answers } = action.payload;
      const exam = state.exams.find((item) => item.id === examId);
      if (!exam) {
        return;
      }

      const score = exam.questions.reduce((acc, question) => {
        if (answers[question.id] === question.correctOptionId) {
          return acc + 1;
        }
        return acc;
      }, 0);

      state.attempts.push({
        id: attemptId,
        examId,
        userEmail,
        answers,
        score,
        totalQuestions: exam.questions.length,
        submittedAt: new Date().toISOString(),
      });
    },
  },
});

export const { submitExam } = examsSlice.actions;
export default examsSlice.reducer;
