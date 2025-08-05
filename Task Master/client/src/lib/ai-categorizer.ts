export function categorizeTask(text: string): "work" | "study" | "personal" {
  const lowercaseText = text.toLowerCase();
  
  const keywords = {
    work: [
      'meeting', 'report', 'presentation', 'boss', 'client', 'project', 
      'deadline', 'conference', 'email', 'call', 'budget', 'proposal',
      'schedule', 'appointment', 'colleague', 'office', 'team', 'manager',
      'review', 'analysis', 'strategy', 'business', 'department', 'task',
      'quarterly', 'annual', 'performance', 'revenue', 'sales', 'marketing'
    ],
    study: [
      'exam', 'study', 'homework', 'assignment', 'research', 'notes',
      'lecture', 'class', 'professor', 'university', 'college', 'school',
      'test', 'quiz', 'paper', 'thesis', 'dissertation', 'book', 'chapter',
      'learn', 'practice', 'review', 'prepare', 'course', 'subject',
      'math', 'science', 'history', 'english', 'biology', 'chemistry',
      'physics', 'computer', 'programming', 'coding', 'algorithm'
    ],
    personal: [
      'shopping', 'home', 'family', 'personal', 'health', 'exercise',
      'doctor', 'appointment', 'grocery', 'clean', 'laundry', 'cook',
      'dinner', 'lunch', 'breakfast', 'weekend', 'vacation', 'trip',
      'friend', 'birthday', 'party', 'hobby', 'movie', 'book', 'music',
      'gym', 'workout', 'run', 'walk', 'yoga', 'meditation', 'relax',
      'pet', 'garden', 'repair', 'maintenance', 'bill', 'bank', 'finance'
    ]
  };
  
  // Count keyword matches for each category
  const scores = {
    work: 0,
    study: 0,
    personal: 0
  };
  
  for (const [category, words] of Object.entries(keywords)) {
    for (const word of words) {
      if (lowercaseText.includes(word)) {
        scores[category as keyof typeof scores]++;
      }
    }
  }
  
  // Return category with highest score
  const maxScore = Math.max(scores.work, scores.study, scores.personal);
  
  if (maxScore === 0) {
    return 'personal'; // default category
  }
  
  if (scores.work === maxScore) return 'work';
  if (scores.study === maxScore) return 'study';
  return 'personal';
}
