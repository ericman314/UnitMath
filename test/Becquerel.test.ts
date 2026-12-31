import unit from '../src/Unit'

test('converts becquerels with short and long prefixes', () => {
  expect(unit('1 Bq').to('s^-1').getValue()).toEqual(1)
  expect(unit('2 kBq').to('becquerels').getValue()).toEqual(2000)
  expect(unit('3 megabecquerel').to('Bq').getValue()).toEqual(3e6)
})
