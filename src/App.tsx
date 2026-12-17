import React from 'react';
import Layout from './common/Layout';
import * as Router from 'react-router';
import style from './style';
import Homepage from './pages/homepage.mdx';
import SB from './pages/sb.mdx';
import Mdx from './common/Mdx';
import 'react-babylon-lite/intrinsics';

export default function App(): React.JSX.Element {
    return <div style={style.root}>
        <Router.MemoryRouter useTransitions>
            <Layout>
                <React.ViewTransition>
                    <Router.Routes>
                        <Router.Route path="/" element={<Mdx element={<Homepage />} />} />
                        <Router.Route path="/sb" element={<Mdx element={<SB />} />} />
                    </Router.Routes>
                </React.ViewTransition>
            </Layout>
        </Router.MemoryRouter>
    </div>
}