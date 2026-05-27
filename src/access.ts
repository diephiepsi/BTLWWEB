// src/access.ts
import type { IInitialState } from './services/base/typing';

function hasRole(user: unknown): user is { role: string } {
  return !!user && typeof user === 'object' && 'role' in user;
}

export default function access(initialState: IInitialState) {
  const { currentUser } = initialState;

  const isStudent = hasRole(currentUser) && currentUser.role === 'student';
  const isLecturer = hasRole(currentUser) && currentUser.role === 'lecturer';
  const isAdmin = hasRole(currentUser) && currentUser.role === 'admin';

  return {
    canAccess: true,                    // ai cũng vào được diễn đàn
    isStudent,
    isLecturer,
    isAdmin,
    canPostQuestion: isStudent || isLecturer,   // chỉ SV & GV được đăng câu hỏi
    canManage: isAdmin,                 // chỉ Admin quản trị
    canVote: isStudent || isLecturer || isAdmin,
  };
}