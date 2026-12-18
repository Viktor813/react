import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

export const AppRouter = ({ pages }) => (
  <BrowserRouter>
    <nav style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
      {pages.map((p) => (
        <NavLink
          key={p.path}
          to={p.path}
          style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
        >
          {p.label}
        </NavLink>
      ))}
    </nav>

    <Routes>
      {pages.map((p) => (
        <Route key={p.path} path={p.path} element={p.element} />
      ))}
    </Routes>
  </BrowserRouter>
);
