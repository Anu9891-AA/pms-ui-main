import namor from "namor";

const range = (len) => {
  const arr = [];
  for (let i = 0; i < len; i++) {
    arr.push(i);
  }
  return arr;
};

const newIntern = () => {
  const statusChance = Math.random();
  return {
    firstName: namor.generate({ words: 1, numbers: 0 }),
    lastName: namor.generate({ words: 1, numbers: 0 }),
    phone: namor.generate({ words: 1, numbers: 0 }),
    email: namor.generate({ words: 1, numbers: 0 }) + "@gmail.com",
    startDate: "01/02/2020",
    endDate: "01/02/2021",
    address: namor.generate({ words: 1, numbers: 0 }),
    city: namor.generate({ words: 1, numbers: 0 }),
    state: namor.generate({ words: 1, numbers: 0 }),
    country: namor.generate({ words: 1, numbers: 0 }),
    zipcode: namor.generate({ words: 1, numbers: 0 }),
    skypeId: namor.generate({ words: 1, numbers: 0 }) + "@outlook.com",
    carreerGoal: namor.generate({ words: 1, numbers: 0 }),
    mentorName: namor.generate({ words: 1, numbers: 0 }),
    techSupervisor: namor.generate({ words: 1, numbers: 0 }),
  };
};

export default function makeData(...lens) {
  const makeDataLevel = (depth = 0) => {
    const len = lens[depth];
    return range(len).map((d) => {
      return {
        ...newIntern(),
        subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
      };
    });
  };

  return makeDataLevel();
}
