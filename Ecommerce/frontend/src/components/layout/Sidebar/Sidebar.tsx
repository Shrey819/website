import type { ReactNode } from "react";

type SidebarProps = {
  children: ReactNode;
  title?: string;
};

const Sidebar = ({ children, title }: SidebarProps) => {
  return (
    <aside className="sidebar" aria-label={title ?? "Sidebar"}>
      {title ? <h2>{title}</h2> : null}
      {children}
    </aside>
  );
};

export default Sidebar;

