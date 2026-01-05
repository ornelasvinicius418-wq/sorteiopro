import { useState } from 'react';

interface UserGreetingProps {
  userName: string;
  isAdmin: boolean;
  onUserNameChange: (name: string) => void;
}

export const UserGreeting = ({ userName, isAdmin, onUserNameChange }: UserGreetingProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(userName);

  const handleSave = () => {
    if (tempName.trim()) {
      onUserNameChange(tempName.trim());
    }
    setIsEditing(false);
  };

  return (
    <div className="bg-chat inline-block px-4 py-2 rounded-full shadow-sm">
      {isEditing ? (
        <div className="flex items-center gap-2">
          <span className="text-chat-foreground text-sm">Olá,</span>
          <input
            type="text"
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            className="px-2 py-1 bg-muted border border-border rounded text-chat-foreground text-sm w-32 focus:outline-none focus:ring-1 focus:ring-primary"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            autoFocus
          />
          <button
            onClick={handleSave}
            className="px-2 py-1 bg-primary text-primary-foreground rounded text-xs"
          >
            OK
          </button>
        </div>
      ) : (
        <span
          className={`text-chat-foreground text-sm ${isAdmin ? 'cursor-pointer hover:text-primary' : ''}`}
          onClick={() => isAdmin && setIsEditing(true)}
        >
          Olá, {userName}
        </span>
      )}
    </div>
  );
};
