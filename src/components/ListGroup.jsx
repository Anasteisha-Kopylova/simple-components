import React, { Component } from 'react';

class ListGroup extends Component {
  render() {
    const { children, title = "List Group Component" } = this.props;

    return (
      <div>
        <h1>{title}</h1>
        <ul className='list-group'>
          {React.Children.map(children, (child, index) => (
            <li key={index} className='list-group-item'>
              {child}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default ListGroup;