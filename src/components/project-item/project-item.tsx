import { Icon } from "../icons";

const sprites = {
  sword: (
    <>
      <path fill="#9971f5" d="M7 15h3v3H7zM5 17h3v3H5zM3 19h3v3H3z" />
      <path
        fill="#ffac4c"
        d="M4 11h3v2h2v2h2v2h2v3h-2v-2H9v-2H7v-2H4zM2 20h3v3H2z"
      />
      <path
        fill="#deecff"
        d="M8 13h2v-2h2V9h2V7h2V5h2V3h4v4h-2v2h-2v2h-2v2h-2v2h-2v2h-1v-2H9v-1H8z"
      />
      <path
        fill="#9e83ff"
        d="M11 14h2v-2h2v-2h2V8h2V6h2V5h1v2h-2v2h-2v2h-2v2h-2v2h-2v2h-1z"
      />
      <path
        fill="#ffd877"
        d="M4 4h1v4H4zM3 5h3v1H3zM19 16h1v4h-1zM18 17h3v1h-3z"
      />
    </>
  ),
  crate: (
    <>
      <path fill="#bf6333" d="M2 5h20v16H2z" />
      <path fill="#713826" d="M4 7h16v12H4z" />
      <path fill="#e99544" d="M5 8h4v10H5zM10 8h4v10h-4zM15 8h4v10h-4z" />
      <path
        fill="#ffcb72"
        d="M2 4h20v2H2zM2 6h2v14H2zM2 19h20v1H2zM5 16h2v-2h3v-2h3v-2h3V8h3v3h-2v2h-3v2h-3v2H8v1H5z"
      />
      <path
        fill="#eae3d5"
        d="M1 4h5v2H3v2H1zM18 4h5v4h-2V6h-3zM1 17h2v2h3v2H1zM21 17h2v4h-5v-2h3z"
      />
    </>
  ),
  camera: (
    <>
      <path fill="#a9bcda" d="M2 6h7V4h7v2h6v14H2zM4 4h3v2H4z" />
      <path fill="#434667" d="M2 10h20v8H2zM8 8h10v10H8z" />
      <path
        fill="#dbeaff"
        d="M10 7h6v1h2v2h1v6h-1v2h-2v1h-6v-1H8v-2H7v-6h1V8h2z"
      />
      <path fill="#182139" d="M10 9h6v1h1v6h-1v1h-6v-1H9v-6h1z" />
      <path fill="#65d7ea" d="M11 11h4v4h-4z" />
      <path fill="white" d="M11 10h2v2h-2zM4 7h3v2H4z" />
      <path fill="#ff5577" d="M19 7h2v2h-2z" />
    </>
  ),
};

export type Project = {
  name: string;
  repo: string;
  description: string;
  stack: string[];
  icon: keyof typeof sprites;
};

export default function ProjectItem({ project }: { project: Project }) {
  return (
    <a
      className="card"
      href={`https://github.com/thedarkbeet/${project.repo}`}
      aria-label={`View ${project.name} on GitHub`}
    >
      <svg
        className="sprite"
        aria-hidden="true"
        width="48"
        height="48"
        viewBox="0 0 24 24"
        shapeRendering="crispEdges"
      >
        {sprites[project.icon]}
      </svg>
      <Icon name="arrow" />
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <ul>
        {project.stack.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </a>
  );
}
