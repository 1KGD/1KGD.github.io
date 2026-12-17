import React from 'react';
import * as Router from 'react-router';
import style from '../style';

function TopBar(): React.JSX.Element {
    const location = Router.useLocation();
    return <div style={style.topBar}>
        <Router.NavLink to="/" style={{ margin: "auto" }}>1KGD{location.pathname}</Router.NavLink>
    </div>
}

export default function Layout({ children }: React.PropsWithChildren): React.JSX.Element {
    return <div style={style.content}>
        <TopBar />
        {children}
    </div>; 
}