import { Link } from "react-router-dom";
import { ArrowLeft, Instagram, Github, Copy, Check } from "lucide-react";
import { useState } from "react";

const Support = () => {
    const [copied, setCopied] = useState(false);
    const pixKey = "11992515086"; // Substitua pela sua chave PIX real

    const handleCopyPix = () => {
        navigator.clipboard.writeText(pixKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Background effects */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
            </div>

            <div className="relative container py-8 md:py-12">
                {/* Back button */}
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Voltar
                </Link>

                {/* Header */}
                <header className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gradient mb-4">
                        Apoie o Criador
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Se você gostou deste projeto, considere apoiar o desenvolvimento!
                        Siga nas redes sociais ou faça uma contribuição via PIX.
                    </p>
                </header>

                {/* Content */}
                <div className="max-w-2xl mx-auto space-y-6">
                    {/* Social Links */}
                    <div className="glass-card p-8 rounded-2xl border border-border/50">
                        <h2 className="text-2xl font-bold mb-6 text-center">Redes Sociais</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Instagram */}
                            <a
                                href="https://instagram.com/lucas.marujo" // Substitua pelo seu Instagram
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:scale-105"
                            >
                                <div className="p-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
                                    <Instagram className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <p className="font-semibold">Instagram</p>
                                    <p className="text-sm text-muted-foreground">@lucas.marujo</p>
                                </div>
                            </a>

                            {/* GitHub */}
                            <a
                                href="https://github.com/lucasmarujo" // Substitua pelo seu GitHub
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-slate-500/10 to-slate-700/10 border border-slate-500/20 hover:border-slate-500/40 transition-all duration-300 hover:scale-105"
                            >
                                <div className="p-3 rounded-full bg-gradient-to-br from-slate-600 to-slate-800">
                                    <Github className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <p className="font-semibold">GitHub</p>
                                    <p className="text-sm text-muted-foreground">@lucasmarujo</p>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* PIX Section */}
                    <div className="glass-card p-8 rounded-2xl border border-border/50">
                        <h2 className="text-2xl font-bold mb-6 text-center">Contribua via PIX</h2>
                        <div className="space-y-4">
                            <p className="text-center text-muted-foreground">
                                Sua contribuição ajuda a manter este projeto ativo e a desenvolver novas funcionalidades!
                            </p>

                            <div className="relative">
                                <div className="p-4 bg-secondary/50 rounded-lg border border-border/50">
                                    <p className="text-sm text-muted-foreground mb-2">Chave PIX:</p>
                                    <div className="flex items-center justify-between gap-4">
                                        <code className="text-sm md:text-base font-mono break-all">
                                            {pixKey}
                                        </code>
                                        <button
                                            onClick={handleCopyPix}
                                            className="flex-shrink-0 p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
                                            title="Copiar chave PIX"
                                        >
                                            {copied ? (
                                                <Check className="h-5 w-5 text-green-500" />
                                            ) : (
                                                <Copy className="h-5 w-5 text-primary" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                                {copied && (
                                    <p className="text-sm text-green-500 text-center mt-2 animate-in fade-in">
                                        Chave PIX copiada!
                                    </p>
                                )}
                            </div>

                            <div className="text-center pt-4">
                                <p className="text-sm text-muted-foreground">
                                    💝 Muito obrigado pelo seu apoio!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Support;
