import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button, Drawer, Layout, Menu } from 'antd';

import { useSelector } from 'react-redux';
import { selectCurrentAdmin } from '@/redux/auth/selectors';

import { useAppContext } from '@/context/appContext';

import useLanguage from '@/locale/useLanguage';
import logoIcon from '@/style/images/logo-icon.svg';
import logoText from '@/style/images/logo-text.svg';

import useResponsive from '@/hooks/useResponsive';

import {
  SettingOutlined,
  CustomerServiceOutlined,
  ContainerOutlined,
  FileSyncOutlined,
  DashboardOutlined,
  TagOutlined,
  TagsOutlined,
  UserOutlined,
  CreditCardOutlined,
  MenuOutlined,
  FileOutlined,
  ShopOutlined,
  FilterOutlined,
  WalletOutlined,
  ReconciliationOutlined,
} from '@ant-design/icons';

const { Sider } = Layout;

export default function Navigation() {
  const { isMobile } = useResponsive();

  return isMobile ? <MobileSidebar /> : <Sidebar collapsible={false} />;
}

function Sidebar({ collapsible, isMobile = false }) {
  let location = useLocation();

  const currentAdmin = useSelector(selectCurrentAdmin);

  const businessRoles = currentAdmin?.businessRoles || [];
  const isOwner = currentAdmin?.role === 'owner';

  const { state: stateApp, appContextAction } = useAppContext();
  const { isNavMenuClose } = stateApp;
  const { navMenu } = appContextAction;
  const [showLogoApp, setLogoApp] = useState(isNavMenuClose);
  const [currentPath, setCurrentPath] = useState(location.pathname.slice(1));

  const translate = useLanguage();
  const navigate = useNavigate();

  const items = [ 
    
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: <Link to={'/'}>{translate('dashboard')}</Link>,
    },
    
    {
      key: 'contract',
      icon: <FileOutlined />,
      label: <Link to="/contract">Kontrak</Link>,
    },

    {
      key: 'expertMaster',
      icon: <UserOutlined />,
      label: <Link to="/expert">Tenaga Ahli</Link>,
    },

    {
      key: 'masterData',
      icon: <SettingOutlined />,
      label: <Link to="/master-data">Master Data</Link>,
    },

    {
      key: 'userAccount',
      icon: <UserOutlined />,
      label: <Link to="/user-account">Akun Pengguna</Link>,
    },

    {
     key: 'expense',
     icon: <WalletOutlined />,
     label: <Link to="/expense">Pengeluaran</Link>,
    },
    {
     key: 'expense-review',
     icon: <FileOutlined />,
     label: <Link to="/expense-review">Periksa Pengeluaran</Link>,
    },
    {
      key: 'timesheet-review',
      icon: <FileSyncOutlined />,
      label: (
        <Link to="/timesheet-review">
          Periksa Timesheet
        </Link>
      ),
    },
    {
      key: 'timesheet',
      icon: <UserOutlined />,
      label: <Link to="/timesheet">Timesheet</Link>,
    },
    {
      key: 'customer',
      icon: <CustomerServiceOutlined />,
      label: <Link to={'/customer'}>{translate('customers')}</Link>,
    },
    {
      key: 'project',
      icon: <FileOutlined />,
      label: <Link to="/project">Proyek</Link>,
    },

    {
      key: 'invoice',
      icon: <ContainerOutlined />,
      label: <Link to={'/invoice'}>{translate('invoices')}</Link>,
    },
    {
      key: 'quote',
      icon: <FileSyncOutlined />,
      label: <Link to={'/quote'}>{translate('quote')}</Link>,
    },
    {
      key: 'payment',
      icon: <CreditCardOutlined />,
      label: <Link to={'/payment'}>{translate('payments')}</Link>,
    },

    {
      key: 'paymentMode',
      label: <Link to={'/payment/mode'}>{translate('payments_mode')}</Link>,
      icon: <WalletOutlined />,
    },
    {
      key: 'taxes',
      label: <Link to={'/taxes'}>{translate('taxes')}</Link>,
      icon: <ShopOutlined />,
    },
    {
      key: 'generalSettings',
      label: <Link to={'/settings'}>{translate('settings')}</Link>,
      icon: <SettingOutlined />,
    },
    {
      key: 'change-control',
      icon: <FileSyncOutlined />,
      label: (
        <Link to="/change-control">
          Pengajuan dan Persetujuan Perubahan
        </Link>
      ),
    },
    {
      key: 'dashboard-kpi',
      icon: <DashboardOutlined />,
      label: (
        <Link to="/dashboard-kpi">
          Dashboard KPI
        </Link>
      ),
    },
    {
      key: 'about',
      label: <Link to={'/about'}>{translate('about')}</Link>,
      icon: <ReconciliationOutlined />,
    },
  ];

  const menuRoles = {
    customer: ['sales'],
    quote: ['sales'],
    contract: ['sales'],
    invoice: ['finance'],
    payment: ['finance'],
    project: ['project_manager'],
    timesheet: ['expert'],
    expense: ['project_team'],
    'expense-review': ['expense_approver'],
    'timesheet-review': ['project_manager'],
    'change-control': ['project_manager', 'management'],
    'dashboard-kpi': ['project_manager', 'management', 'finance'],
  };

  const ownerMenus = [
  'masterData',
  'userAccount',
  'expertMaster',
  'paymentMode',
  'taxes',
  'generalSettings',
  ];

  const visibleItems = items.filter((item) => {
    if (item.key === 'about') {
      return true;
    }

    if (ownerMenus.includes(item.key)) {
      return isOwner;
    }

  const permittedRoles = menuRoles[item.key];

    return permittedRoles
      ? permittedRoles.some((role) => businessRoles.includes(role))
      : false;
  });

  useEffect(() => {
    if (location)
      if (currentPath !== location.pathname) {
        if (location.pathname === '/') {
          setCurrentPath('dashboard');
        } else setCurrentPath(location.pathname.slice(1));
      }
  }, [location, currentPath]);

  useEffect(() => {
    if (isNavMenuClose) {
      setLogoApp(isNavMenuClose);
    }
    const timer = setTimeout(() => {
      if (!isNavMenuClose) {
        setLogoApp(isNavMenuClose);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [isNavMenuClose]);
  const onCollapse = () => {
    navMenu.collapse();
  };

  return (
    <Sider
      collapsible={collapsible}
      collapsed={collapsible ? isNavMenuClose : collapsible}
      onCollapse={onCollapse}
      className="navigation"
      width={256}
      style={{
        overflow: 'auto',
        height: '100vh',

        position: isMobile ? 'absolute' : 'relative',
        bottom: '20px',
        ...(!isMobile && {
          // border: 'none',
          ['left']: '20px',
          top: '20px',
          // borderRadius: '8px',
        }),
      }}
      theme={'light'}
    >
      <div
        className="logo"
        onClick={() => navigate('/')}
        style={{
          cursor: 'pointer',
        }}
      >
        <img src={logoIcon} alt="Logo" style={{ marginLeft: '-5px', height: '40px' }} />

        {!showLogoApp && (
          <img
            src={logoText}
            alt="Logo"
            style={{
              marginTop: '3px',
              marginLeft: '10px',
              height: '38px',
            }}
          />
        )}
      </div>
      <Menu
        items={visibleItems}
        mode="inline"
        theme={'light'}
        selectedKeys={[currentPath]}
        style={{
          width: 256,
        }}
      />
    </Sider>
  );
}

function MobileSidebar() {
  const [visible, setVisible] = useState(false);
  const showDrawer = () => {
    setVisible(true);
  };
  const onClose = () => {
    setVisible(false);
  };

  return (
    <>
      <Button
        type="text"
        size="large"
        onClick={showDrawer}
        className="mobile-sidebar-btn"
        style={{ ['marginLeft']: 25 }}
      >
        <MenuOutlined style={{ fontSize: 18 }} />
      </Button>
      <Drawer
        width={250}
        // style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}
        placement={'left'}
        closable={false}
        onClose={onClose}
        open={visible}
      >
        <Sidebar collapsible={false} isMobile={true} />
      </Drawer>
    </>
  );
}
