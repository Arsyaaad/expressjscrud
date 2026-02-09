const prisma = require("../helpers/prisma.js")
const {siswaSchema} = require('../helpers/schema.js')

const getSiswa = async (req, res) => {
    try {
        const siswa = await prisma.siswa.findMany()

        return res.json({
            success: true,
            message: "Get Data Siswa Success",
            data: siswa
        })
    } catch (error) {
        console.log(error)

        return res.status(500).json({
            success: false,
            message: "Get Data Siswa Failed"
        })
    }
}

const createSiswa = async (req, res) => {
    try {
        const parse = siswaSchema.safeParse(req.body);

        if (!parse.success) {
            const errorMessages = parse.error.issues.map(err => `${err.path} - ${err.message}`);
            return res.json({
                success: false,
                message: errorMessages,
                data: null,
            });
        }

        // Simpan data siswa termasuk path gambar
        const siswa = await prisma.siswa.create({
            data: {
                nama: parse.data.nama,
                tanggal_lahir: parse.data.tanggal_lahir,
                kelas: parse.data.kelas,
                gambar: req.file ? req.file.path : null, // Path gambar
            },
        });

        return res.json({
            success: true,
            message: "Buat Data Siswa Berhasil",
            data: siswa,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Create Data Siswa Failed",
        });
    }
};

const updateSiswa = async(req, res) => {
    try {
        const {id} = req.params

        const parse = postSchema.safeParse(req.body)

        if (!parse.success) {
            const errorMessages = parse.error.issues.map(err => `${err.path} - ${err.message}`)
        
        return res.json({
            success: false,
            message: errorMessages,
            data: null
        })
        }
        
        const post = await prisma.post.update({
            where : {
                id: Number.parseInt(id),
            },
            data : {
                author_name: parse.data.author_name,
                title: parse.data.title,
                content: parse.data.content,
                published: parse.data.published
            }
        })

        return res.json({
            success: true,
            message: "Edit Data Post Berhasil",
            data: post
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            success: false,
            message: "Update Data Post Failed"
        })
    }
}

const deleteSiswa = async (req, res) => {
    try {
        const {id} = req.params

        const post = await prisma.post.findFirst({
            where: {
                id: Number.parseInt(id)
            }
        })

        await prisma.post.delete({
            where : {
                id : Number.parseInt(id)
            }
        })
        return res.json({
            success: true,
            message: "Hapus Data Post Berhasil",
            data: post
        })
        
    } catch (error) {
        console.log(error)

        return res.status(500).json({
            success: false,
            message: "Delete Data Post Failed"
        })
    }
}

module.exports = {
    getSiswa,
    createSiswa,
    updateSiswa,
    deleteSiswa

};