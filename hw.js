
const navalHistoryPortal = {
    portalName: "Yamato History",
    
    // Коллекции (обязательное требование: массивы)
    // Массив всех подготовленных к публикации статей
    allArticles: [
        "Орудия главного калибра", 
        "Тактика ночного боя", 
        "Радарные системы", 
        "Подводные лодки",
        "Орудийные снаряды"
    ],
    
    
    publishedArticles: [
        "Орудия главного калибра", 
        "Орудийные снаряды"
    ],

    /*
     * === ЗАДАНИЕ 2.4 (2 уровень) ===
     функция diff
    */
    getUnpublishedArticles: function() {
        return this.allArticles.filter(article => !this.publishedArticles.includes(article));
    },

    /*
     === ЗАДАНИЕ 3.6 (3 уровень) ===
     Функция rle: реализует RLE сжатие.
     
    3. СТРОКА (обязательное требование)
     */
    compressArchiveSignal: function(signalString) {
        let compressedResult = '';
        let remainingStr = signalString; 
        
                while (remainingStr.length > 0) {
            let char = remainingStr[0];
            let count = 0;
            
            while (remainingStr[count] === char) {
                count++;
            }
            
            // Записываем символ. Если он встречается больше 1 раза подряд — добавляем цифру
            compressedResult += char + (count > 1 ? count : '');
            
            // Отрезаем обработанную часть от начала строки
            remainingStr = remainingStr.slice(count);
        }
        
        return compressedResult;
    }
};

// ==========================================
// Демонстрация работы функций
// ==========================================

console.log(`=== Портал: ${navalHistoryPortal.portalName} ===\n`);

// Проверка Задания 2.4
console.log("--- Задание 2.4 (Функция diff) ---");
const draftArticles = navalHistoryPortal.getUnpublishedArticles();
console.log("Статьи, ожидающие публикации:", draftArticles);
// Ожидаемый вывод: [ 'Тактика ночного боя', 'Радарные системы', 'Подводные лодки' ]


// Проверка Задания 3.6
console.log("\n--- Задание 3.6 (Функция RLE сжатия) ---");
const rawRadioSignal = "ТТТАААККККТТТТТТИИИИККККАА"; // Пример
const compressedSignal = navalHistoryPortal.compressArchiveSignal(rawRadioSignal);

console.log(`Исходный радиосигнал флота: ${rawRadioSignal}`);
console.log(`Сжатый радиосигнал (RLE):   ${compressedSignal}`);
// Ожидаемый вывод: Т3А3К4Т6И4К4А2



// Добавляем новые данные в наш объект
navalHistoryPortal.shipGunCalibers = [127, 155, 203, 460]; // Калибры в мм
navalHistoryPortal.fleetSuppliesUnits = [10, 2, 5];        // Условные единицы снабжения

navalHistoryPortal.calculateFirepowerFactor = function(calibers) {
    let sum = 0;
    let i = 0;
    
    while (i < calibers.length) {
        sum += calibers[i] * calibers[i];
        i++;
    }
    return sum;
};

/*
 
 Расчет общего веса припасов (сумма) и коэффициента нагрузки (произведение).
 */
navalHistoryPortal.getLogisticsData = function(units) {
    let sum = 0;
    let mult = units.length > 0 ? 1 : 0;
    
    // Копируем массив, чтобы не испортить оригинал
    let tempCollection = [...units]; 

    while (tempCollection.length > 0) {
        let val = tempCollection.pop(); // Достаем последний элемент
        sum += val;
        mult *= val;
    }

    return { 
        totalSum: sum, 
        totalProduct: mult 
    };
};

// ==========================================
// Демонстрация в консоли
// ==========================================

console.log("\n--- Задание 1.3 (Сумма квадратов калибров) ---");
const firepower = navalHistoryPortal.calculateFirepowerFactor(navalHistoryPortal.shipGunCalibers);
console.log(`Суммарный фактор мощности: ${firepower}`);

console.log("\n--- Задание 1.4 (Сумма и Произведение снабжения) ---");
const logistics = navalHistoryPortal.getLogisticsData(navalHistoryPortal.fleetSuppliesUnits);
console.log(`Общий объем: ${logistics.totalSum}, Коэффициент нагрузки: ${logistics.totalProduct}`);