// ShareButton.jsx（dev-standardsのsymlink共有）の型定義。
// 型定義が無いと、TypeScriptは、既定値の無い分割代入のprops（renderModal）を「必須」と推論し、
// 使わないpropsも渡す必要があり、tsc -bが失敗する。AppShell.d.tsと同じ事情（dev-standards#1666）。
interface ShareButtonProps {
  label?: string;
  className?: string;
  getUrl?: () => string;
  renderModal?: (args: {
    label: string;
    shareUrl: string;
    copied: boolean;
    onCopy: () => void;
    onClose: () => void;
  }) => React.ReactNode;
}

declare function ShareButton(props: ShareButtonProps): React.JSX.Element;
export default ShareButton;
