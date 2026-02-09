const z = require('zod');

// Schema untuk Post
const postSchema = z.object({
    title: z.string(),
    author_name: z.string(),
    content: z.string(),
    published: z.boolean(),
});



// Schema untuk Siswa
const siswaSchema = z.object({
    nama: z.string().min(1, "Nama tidak boleh kosong"),
    tanggal_lahir: z
        .string()
        .refine((val) => !isNaN(Date.parse(val)), {
            message: "Tanggal lahir harus berupa tanggal yang valid (YYYY-MM-DD)",
        }),
    kelas: z.string().min(1, "Kelas tidak boleh kosong"),
    gambar: z
        .string()
        .regex(/\.(jpg|jpeg|png|gif)$/i, "Gambar harus berupa file jpg, jpeg, png, atau gif"),
});

// Fungsi untuk parsing data siswa
const parseSiswa = (req) => {
    const parseResult = siswaSchema.safeParse({
        ...req.body,
        tanggal_lahir: req.body.tanggal_lahir, // Tetap dalam format string untuk validasi
        gambar: req.file ? req.file.originalname : "", // Ambil nama file dari multer
    });

    if (!parseResult.success) {
        // Kembalikan error jika validasi gagal
        return {
            success: false,
            errors: parseResult.error.issues.map((err) => ({
                path: err.path[0],
                message: err.message,
            })),
        };
    }

    return {
        success: true,
        data: {
            ...parseResult.data,
            tanggal_lahir: new Date(parseResult.data.tanggal_lahir), // Konversi ke Date
            gambar: req.file ? req.file.path : null, // Path gambar
        },
    };
};

module.exports = {
    postSchema,
    siswaSchema,
    parseSiswa,
};
