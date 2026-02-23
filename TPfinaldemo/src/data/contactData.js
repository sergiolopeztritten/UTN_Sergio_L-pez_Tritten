const contacts = [
    {
        id: 1,
        name: 'Yoda',
        last_time_connection: 'Hace 2 horas',
        profile_picture: 'https://images.immediate.co.uk/production/volatile/sites/3/2017/12/yoda-the-empire-strikes-back-28a7558.jpg?quality=90&webp=true&resize=800,534',
        messages: [
            { id: 1, text: 'Hola, ¿cómo estás?', send_by_me: true, time: '12:00', is_read: true },
            { id: 2, text: 'Bien yo estoy. ¿Tú?', send_by_me: false, time: '12:05', is_read: true },
            { id: 3, text: '¡Excelente! Gracias por preguntar.', send_by_me: true, time: '12:06', is_read: true }
        ]
    },
    {
        id: 2,
        name: 'Pepe Argento',
        last_time_connection: 'Hace 3 horas',
        profile_picture: 'https://www.clarin.com/img/2022/01/20/GWR2-6fo__1256x620__1.jpg',
        messages: [
            { id: 1, text: '¡Holaaa! ¿Qué tal el día?', send_by_me: true, time: '09:00', is_read: true },
            { id: 2, text: 'Todo bien, trabajando como siempre...', send_by_me: false, time: '09:15', is_read: false }
        ]
    },
    {
        id: 3,
        name: 'Darth Vader',
        last_time_connection: 'En línea',
        profile_picture: 'https://upload.wikimedia.org/wikipedia/en/7/76/Darth_Vader.jpg',
        messages: [
            { id: 1, text: 'Luke, yo soy tu padre.', send_by_me: false, time: '08:00', is_read: true },
            { id: 2, text: '¡Eso es imposible!', send_by_me: true, time: '08:01', is_read: true }
        ]
    }
]

export default contacts
