import React from 'react';
import style from '../style';
import * as Router from 'react-router';

interface PageEntry {
    title: string,
    href: string,
}

export default function PageNav({ pages }: { pages: PageEntry[] }): React.JSX.Element {
    return <div style={{ display: "flex" }}>
        {pages.map((page, i) => <NavEntry page={page} key={i} />)}
    </div>
}

function NavEntry({ page }: { page: PageEntry }): React.JSX.Element {
    return <Router.NavLink to={page.href} style={{ width: "15%", aspectRatio: 1, margin: "5%", display: "flex", ...style.container }}>
        <h2 style={{ margin: "auto" }}>{page.title}</h2>
    </Router.NavLink>
}