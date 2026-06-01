class Ajax {
    /**
     * GET запрос с использованием fetch
     */
    async get(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ошибка: ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error('Ошибка fetch GET:', error);
            return null;
        }
    }

    /**
     * POST запрос с использованием fetch
     */
    async post(url, data) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            console.error('Ошибка fetch POST:', error);
            return null;
        }
    }

    /**
     * DELETE запрос с использованием fetch
     */
    async delete(url) {
        try {
            const response = await fetch(url, { method: 'DELETE' });
            if (response.status === 204) return true; // Успешное удаление без тела ответа
            return await response.json();
        } catch (error) {
            console.error('Ошибка fetch DELETE:', error);
            return null;
        }
    }
}

export const ajax = new Ajax();