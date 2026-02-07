import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface CredentialBoxProps {
  label: string;
  credential: string;
}

const CredentialBox = ({ label, credential }: CredentialBoxProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(credential);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rubix-card p-4 animate-scale-up">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <div className="flex items-center gap-2 rounded-lg bg-secondary p-3">
        <code className="flex-1 font-mono text-sm font-bold tracking-wider text-foreground">
          {credential}
        </code>
        <button
          onClick={handleCopy}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
};

export default CredentialBox;
