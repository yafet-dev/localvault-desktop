import type { EntryType } from '../../types';
import { Mail, Server, Database, FileText, Shield } from 'lucide-react';

export type EntryTypeIconProps = {
  type: EntryType;
  className?: string;
};

export function EntryTypeIcon({ type, className }: EntryTypeIconProps) {
  switch (type) {
    case 'login':
      return <Mail className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'note':
      return <FileText className={className} />;
    default:
      return <Shield className={className} />;
  }
}
