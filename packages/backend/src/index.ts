// Lambda handlers export
export { handler as registerHandler } from './handlers/auth/register.js';
export { handler as loginHandler } from './handlers/auth/login.js';
export { handler as listQuizzesHandler } from './handlers/quizzes/list.js';
export { handler as answerQuizHandler } from './handlers/quizzes/answer.js';
export { handler as getProgressHandler } from './handlers/progress/get.js';
export { handler as updateProgressHandler } from './handlers/progress/update.js';
