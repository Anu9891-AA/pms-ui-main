import namor from "namor";

const range = (len) => {
  const arr = [];
  for (let i = 0; i < len; i++) {
    arr.push(i);
  }
  return arr;
};

const newAction = () => {
  const statusChance = Math.random();
  return {
    prgmName: namor.generate({ words: 1, numbers: 0 }),
    activityName: namor.generate({ words: 1, numbers: 0 }),
    SeqNo: statusChance > 0.2 ? 1 : 2,
    prgmNo: statusChance > 0.2 ? 1 : 2,
    activityType: namor.generate({ words: 1, numbers: 0 }),
    actCreationDate: "01/02/2020",
    actShrtComments: namor.generate({ words: 1, numbers: 0 }),
    actLongDescription: namor.generate({ words: 1, numbers: 0 }),
    actStatusFlg: statusChance > 0.5 ? true : false,
  };
};

export default function makeData(...lens) {
  const makeDataLevel = (depth = 0) => {
    const len = lens[depth];
    return range(len).map((d) => {
      return {
        ...newAction(),
        subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
      };
    });
  };

  return makeDataLevel();
}
