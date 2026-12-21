import { NavLink } from 'react-router-dom';

export function AboutPage() {
  return (
    <section>
      <h1>About</h1>
      <p>
        Made by <NavLink to="https://github.com/fernoe1">Temirlan</NavLink> for the{' '}
        <NavLink to="https://rs.school/courses/reactjs">RS School React course</NavLink>
      </p>
    </section>
  );
}
