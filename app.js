

// ТАПШЫРМА №1
let password = prompt('ВЕДИТЕ ПАРОЛЬ!')

switch (password) {
	case '12345678':
		console.log('ВХОД УСПЕШНО УДАЛСЯ! ВЫ ВВЕЛИ ПРАВИЛЬНЫЙ ПАРОЛЬ!')
		break
	default:
		console.log('ВХОД НЕ УДАЛСЯ,ПОВТОРИТЕ ЧЕРЕЗ 30 сек')
}

// ТАПШЫРМА №2
let period = prompt('МЕЗГИЛ ЖАЗ')

switch (period) {
	case '1':
		console.log('КЫШ МЕЗГИЛИ,ЯНВАРЬ АЙЫ')
		break
	case '2':
		console.log('КЫШ МЕЗГИЛИ,ФЕВРАЛЬ АЙЫ')
		break
	case '3':
		console.log('ЖАЗ МЕЗГИЛИ,МАРТ АЙЫ')
		break
	case '4':
		console.log('ЖАЗ МЕЗГИЛИ,АПРЕЛЬ АЙЫ')
		break
	case '5':
		console.log('ЖАЗ МЕЗГИЛИ,МАЙ АЙЫ')
		break
	case '6':
		console.log('ЖАЙ МЕЗГИЛИ,ИЮНЬ АЙЫ')
		break
	case '7':
		console.log('ЖАЙ МЕЗГИЛИ,ИЮЛЬ АЙЫ')
		break
	case '8':
		console.log('ЖАЙ МЕЗГИЛИ,АВГУСТ АЙЫ')
		break
	case '9':
		console.log('КУЗ МЕЗГИЛИ,СЕНТЯБРЬ АЙЫ')
		break
	case '10':
		console.log('КУЗ МЕЗГИЛИ,ОКТЯБРЬ АЙЫ')
		break
	case '11':
		console.log('КУЗ МЕЗГИЛИ,НОЯБРЬ АЙЫ')
		break
	case '12':
		console.log('КЫШ МЕЗГИЛИ,ДЕКАБРЬ АЙЫ')
		break
	default:
		console.log('МЫНДАЙ МЕЗГИЛ,АЙ ЖОК')
}
