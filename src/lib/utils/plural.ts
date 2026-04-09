type TwoForms = [string, string];
type ThreeForms = [string, string, string];

export const noun = (num: number, ...forms: TwoForms | ThreeForms) => {
  let str;

  switch (forms.length) {
    case 2:
      str = num > 1 ? forms[1] : forms[0];
      break;

    default:
      str = forms[getNounPluralForm(num)];
      break;
  }

  return str.replace(/%d/g, `${num}`);
};

export const verb = (num: number, ...forms: ThreeForms) => {
  const str = forms[getVerbPluralForm(num)];
  return str.replace(/%d/g, `${num}`);
};

function getVerbPluralForm(a: number) {
  if (a > 1000000) {
    return 2;
  }

  if (a > 1000 && a < 1000000 && `${a}`.endsWith('000')) {
    a /= 1000;
  }

  if ((a % 10 === 1 && a % 100 !== 11) || a.toString().endsWith('1000')) {
    return 0;
  } else if (a % 10 >= 2 && a % 10 <= 4 && (a % 100 < 10 || a % 100 >= 20)) {
    return 1;
  }
  return 2;
}

function getNounPluralForm(a: number) {
  if (a % 10 === 1 && a % 100 !== 11) {
    return 0;
  } else if (a % 10 >= 2 && a % 10 <= 4 && (a % 100 < 10 || a % 100 >= 20)) {
    return 1;
  }
  return 2;
}

export default noun;
