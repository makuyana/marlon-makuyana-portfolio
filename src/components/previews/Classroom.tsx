import type { Project } from "../../site";

type Scene = Extract<Project, { preview: "classroom" }>["scene"];

export function Classroom({ scene }: { scene: Scene }) {
  return (
    <div className="browser chommie" aria-hidden="true">
      <div className="browser-bar">
        <span>studychommie</span>
      </div>
      <div className="class-grid">
        <div className="notebook">
          <div className="notebook-spread">
            <div className="spine" />
            <div className="notebook-page">
              <p className="note-kicker">
                <em>{scene.mark}</em> {scene.room}
              </p>
              <p className="note-kicker dim">Week from a syllabus</p>
              {scene.lessons.map((lesson) => (
                <p className="note-line" key={lesson.day}>
                  <span>{lesson.day}</span>
                  {lesson.test ? <em>{lesson.title}</em> : lesson.title}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="board">
          <p className="board-label">Leaderboard</p>
          <ol>
            {scene.board.map((row, index) => (
              <li key={row.name}>
                <span className="rank">{index + 1}</span>
                <span className="who">{row.name}</span>
                <span className={index === 0 ? "score is-lead" : "score"}>{row.score}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
