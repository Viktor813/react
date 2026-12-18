import { useState } from 'react';
import './uikit/variables.css';
import { StoreProvider, useStore } from './store/StoreContext';
import { AppRouter } from './router/AppRouter';
import { Button } from './uikit/Button/Button';
import { Input } from './uikit/Input/Input';
import { Form } from './uikit/Form/Form';
import { Modal } from './uikit/Modal/Modal';
import { Pagination } from './uikit/Pagination/Pagination';
import { Map } from './uikit/Map/Map';

const HomePage = () => {
  const { user, setUser, page, setPage } = useStore();
  const [name, setName] = useState('');
  const [isModalOpen, setModalOpen] = useState(false);

  const handleLogin = () => {
    if (name.trim()) setUser(name);
  };

  return (
    <div>
      <h2>Привет, {user || 'Гость'}!</h2>

      <Form onSubmit={handleLogin}>
        <Input
          label="Ваше имя"
          placeholder="Введите имя..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="submit">Сохранить в Store</Button>
      </Form>

      <div style={{ margin: '20px 0' }}>
        <Button variant="outline" onClick={() => setModalOpen(true)}>
          Открыть модалку
        </Button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Инфо">
        <p>Текущая страница в Store: {page}</p>
      </Modal>

      <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
    </div>
  );
};

const MapPage = () => (
  <div>
    <h2>Карта</h2>
    <Map lat={55.0302} lon={82.9204} />
  </div>
);

export default function App() {
  const pages = [
    { path: '/', label: 'Главная', element: <HomePage /> },
    { path: '/map', label: 'Карта', element: <MapPage /> },
  ];

  return (
    <StoreProvider>
      <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
        <AppRouter pages={pages} />
      </div>
    </StoreProvider>
  );
}
