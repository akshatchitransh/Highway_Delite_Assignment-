import { IExperience } from '@/components/MainPage';
import { atom, createStore } from 'jotai'

// export const store = createStore();


export const experienceItemState = atom<IExperience[]>([]);

