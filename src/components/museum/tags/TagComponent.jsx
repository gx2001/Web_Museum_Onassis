import React from 'react';

function TagComponent({tag}) {
    return (
        <div>
            <span
                className="inline-block px-3 py-1 mr-2 mb-2 rounded-full text-white text-sm font-semibold shadow"
                style={{backgroundColor: tag.attributes.color}}
                key={tag.id}
            >
                 {tag.attributes.title.gr}
            </span>
        </div>
    );
}

export default TagComponent;