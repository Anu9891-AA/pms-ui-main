import namor from "namor";

const range = (len) => {
  const arr = [];
  for (let i = 0; i < len; i++) {
    arr.push(i);
  }
  return arr;
};

const newTracking = () => {
  const statusChance = Math.random();
  return {
    internName: namor.generate({ words: 1, numbers: 0 }),
    prgmName: namor.generate({ words: 1, numbers: 0 }),
    careerGoal: namor.generate({ words: 1, numbers: 0 }),
    deadlineDate: "01/02/2020",
    mentorName: namor.generate({ words: 1, numbers: 0 }),
    techSupervisor: namor.generate({ words: 1, numbers: 0 }),
    plnDetailedComments: namor.generate({ words: 1, numbers: 0 }),
    plnInternDescription: namor.generate({ words: 1, numbers: 0 }),
    plnStatusFlg: statusChance > 0.5 ? true : false,
  };
};

export default function makeData(...lens) {
  const makeDataLevel = (depth = 0) => {
    const len = lens[depth];
    return range(len).map((d) => {
      return {
        ...newTracking(),
        subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
      };
    });
  };

  return makeDataLevel();
}
