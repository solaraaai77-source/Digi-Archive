export * from './types';
import type { CameraModel } from './types';
import { CAMERAS_GROUP1 } from './cameras-group1';
import { CAMERAS_GROUP2A } from './cameras-group2a';
import { CAMERAS_GROUP2B } from './cameras-group2b';
import { CAMERAS_GROUP3A } from './cameras-group3a';
import { CAMERAS_GROUP3B } from './cameras-group3b';
import { CAMERAS_GROUP3C } from './cameras-group3c';

export const CAMERAS: CameraModel[] = [
  ...CAMERAS_GROUP1,
  ...CAMERAS_GROUP2A,
  ...CAMERAS_GROUP2B,
  ...CAMERAS_GROUP3A,
  ...CAMERAS_GROUP3B,
  ...CAMERAS_GROUP3C,
];
