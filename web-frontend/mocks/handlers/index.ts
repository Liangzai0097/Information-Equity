import { authHandlers } from './auth';
import { skillHandlers } from './skills';
import { experienceHandlers } from './experiences';
import { careerPathHandlers } from './careerPaths';

export const handlers = [
  ...authHandlers,
  ...skillHandlers,
  ...experienceHandlers,
  ...careerPathHandlers,
];
