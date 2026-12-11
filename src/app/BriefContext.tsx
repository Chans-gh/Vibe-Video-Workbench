import {createContext,useContext} from 'react';
import type {Task,Draft} from '../domain/task.ts';
export type BriefContextValue={task:Task|null;drafts:readonly Draft[];createTarget:(name:string)=>Task|null;setTask:(task:Task)=>void;putDraft:(draft:Draft)=>void;dropDraft:(id:string)=>void;showBrief:()=>void};
export const BriefContext=createContext<BriefContextValue|null>(null);
export function useBrief(){const value=useContext(BriefContext);if(!value)throw Error('Brief provider missing');return value;}
