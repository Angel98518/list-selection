import React, { Fragment, useCallback, useMemo, useState } from 'react'

const ListItem = React.memo(function ListItem({ item, isSelected, onToggle }) {
  return (
    <li
      className={`List__item List__item--${item.color} ${isSelected ? 'List__item--selected' : ''}`}
      onClick={() => onToggle(item.name)}
    >
      {item.name}
    </li>
  )
})

const List = ({ items }) => {
  const [selectedNames, setSelectedNames] = useState(() => new Set())

  const onToggle = useCallback((name) => {
    setSelectedNames((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }, [])

  const selectedList = useMemo(
    () => items.filter((item) => selectedNames.has(item.name)),
    [items, selectedNames]
  )

  return (
    <Fragment>
      {selectedList.length > 0 && (
        <div className="List__summary">
          <strong>Selected:</strong> {selectedList.map((item) => item.name).join(', ')}
        </div>
      )}
      <ul className="List">
        {items.map(item => (
          <ListItem
            key={item.name}
            item={item}
            isSelected={selectedNames.has(item.name)}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </Fragment>
  )
}

// ---------------------------------------
// Do NOT change anything below this line.
// ---------------------------------------

const sizes = ['tiny', 'small', 'medium', 'large', 'huge'];
const colors = ['navy', 'blue', 'aqua', 'teal', 'olive', 'green', 'lime', 'yellow', 'orange', 'red', 'maroon', 'fuchsia', 'purple', 'silver', 'gray', 'black'];
const fruits = ['apple', 'banana', 'watermelon', 'orange', 'peach', 'tangerine', 'pear', 'kiwi', 'mango', 'pineapple'];

const items = sizes.reduce(
  (items, size) => [
    ...items,
    ...fruits.reduce(
      (acc, fruit) => [
        ...acc,
        ...colors.reduce(
          (acc, color) => [
            ...acc,
            {
              name: `${size} ${color} ${fruit}`,
              color,
            },
          ],
          [],
        ),
      ],
      [],
    ),
  ],
  [],
);

export default function App() {
  return <List items={items} />;
}
