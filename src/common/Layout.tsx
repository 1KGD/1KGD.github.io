import React from 'react';
import * as Router from 'react-router';
import style from '../style';

function TopBar(): React.JSX.Element {
    return <div style={style.topBar}>
        <Router.NavLink to="/" style={{ margin: "auto" }}>Top Bar</Router.NavLink>
    </div>
}

export default function Layout({ children }: React.PropsWithChildren): React.JSX.Element {
    return <div style={style.content}>
        <TopBar />
        {children}
    </div>;
}