import React from 'react';

import './title.css';

export default function Title({children}: React.PropsWithChildren): React.JSX.Element {
    return <div className="title-container">
        <div className='title'>
            {children}
        </div>
    </div>;
}