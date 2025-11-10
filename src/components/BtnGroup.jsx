import React, { Component } from 'react';
import classNames from 'classnames';

class BtnGroup extends Component {
  state = { activeButton: null };

  handleClick = (button) => {
    this.setState({ activeButton: button });
  };

  render() {
    const { activeButton } = this.state;
    const { ariaLabel = 'Button group', title = 'Button Group Component' } = this.props; 

    return (
      <div>
        <h1>{title}</h1>
        <div className='btn-group' role='group' aria-label={ariaLabel}>
          {['left', 'right'].map((side) => {
            const isActive = activeButton === side;
            return (
              <button
                key={side}
                type='button'
                className={classNames('btn', 'text-capitalize', side, `btn-${isActive ? 'primary' : 'secondary'}`)}
                aria-pressed={isActive}
                onClick={() => this.handleClick(side)}
              >
                {side}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
}

export default BtnGroup;