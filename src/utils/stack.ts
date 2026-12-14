// A skill counts as "used" by a project when the project lists the skill
// itself or one of these related names (frameworks, ORMs, etc.).
export const stackAliases: Record<string, string[]> = {
  'Node.js': ['Node.js', 'Express.js', 'Express', 'NestJS'],
  'C# / .NET': ['C#', '.NET', 'ASP.NET', 'MVC', 'Entity Framework'],
  'HTML & CSS': ['HTML', 'CSS', 'Tailwind CSS'],
  'Go': ['Go', 'Gin', 'GORM'],
  'Python': ['Python', 'FastAPI'],
  'React': ['React', 'React Native'],
};

export function usesStack(tech: readonly string[], skill: string): boolean {
  const names = stackAliases[skill] ?? [skill];
  return tech.some(t => names.includes(t));
}
