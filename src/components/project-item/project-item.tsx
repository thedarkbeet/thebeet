import type { SpriteName } from "../../../design-system/sprite";

import { Sprite } from "../../../design-system/sprite";
import { Icon } from "../icons";

export type Project = {
  name: string;
  repo: string;
  description: string;
  stack: string[];
  icon: SpriteName;
};

export default function ProjectItem({ project }: { project: Project }) {
  return (
    <a
      className="card beet-panel"
      href={`https://github.com/thedarkbeet/${project.repo}`}
      aria-label={`View ${project.name} on GitHub`}
    >
      <Sprite name={project.icon} />
      <Icon name="arrow" />
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <ul>
        {project.stack.map(item => (
          <li className="beet-tag" key={item}>{item}</li>
        ))}
      </ul>
    </a>
  );
}
