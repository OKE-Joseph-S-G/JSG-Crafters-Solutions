import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import AdminModal from '../../../Components/Admin/AdminModal';

function ExperienceForm({ item, onClose }) {
    const form = useForm({
        role: item?.role || '',
        company: item?.company || '',
        period: item?.period || '',
        description: item?.description || '',
        sort: item?.sort ?? 0,
    });

    function submit(event) {
        event.preventDefault();
        const options = { preserveScroll: true, onSuccess: onClose };
        if (item) {
            form.put(`/admin/journey/experiences/${item.id}`, options);
        } else {
            form.post('/admin/journey/experiences', options);
        }
    }

    return (
        <form className="adminForm" onSubmit={submit}>
            <div className="formGrid">
                <label className="field">
                    <span className="field__label">Poste *</span>
                    <input type="text" value={form.data.role} onChange={(event) => form.setData('role', event.target.value)} required />
                </label>
                <label className="field">
                    <span className="field__label">Structure / contexte *</span>
                    <input type="text" value={form.data.company} onChange={(event) => form.setData('company', event.target.value)} required />
                </label>
                <label className="field">
                    <span className="field__label">Période *</span>
                    <input type="text" value={form.data.period} onChange={(event) => form.setData('period', event.target.value)} placeholder="2026 — Aujourd’hui" required />
                </label>
                <label className="field">
                    <span className="field__label">Ordre</span>
                    <input type="number" min="0" value={form.data.sort} onChange={(event) => form.setData('sort', event.target.value)} />
                </label>
                <label className="field field--full">
                    <span className="field__label">Description (une mission par ligne)</span>
                    <textarea rows="4" value={form.data.description} onChange={(event) => form.setData('description', event.target.value)} />
                </label>
            </div>
            <div className="adminForm__footer">
                <button type="button" className="btn btn--ghost" onClick={onClose}>Annuler</button>
                <button type="submit" className="btn btn--primary" disabled={form.processing}>{item ? 'Enregistrer' : 'Ajouter'}</button>
            </div>
        </form>
    );
}

function EducationForm({ item, onClose }) {
    const form = useForm({
        degree: item?.degree || '',
        school: item?.school || '',
        period: item?.period || '',
        description: item?.description || '',
        sort: item?.sort ?? 0,
    });

    function submit(event) {
        event.preventDefault();
        const options = { preserveScroll: true, onSuccess: onClose };
        if (item) {
            form.put(`/admin/journey/educations/${item.id}`, options);
        } else {
            form.post('/admin/journey/educations', options);
        }
    }

    return (
        <form className="adminForm" onSubmit={submit}>
            <div className="formGrid">
                <label className="field">
                    <span className="field__label">Diplôme / formation *</span>
                    <input type="text" value={form.data.degree} onChange={(event) => form.setData('degree', event.target.value)} required />
                </label>
                <label className="field">
                    <span className="field__label">Établissement *</span>
                    <input type="text" value={form.data.school} onChange={(event) => form.setData('school', event.target.value)} required />
                </label>
                <label className="field">
                    <span className="field__label">Période *</span>
                    <input type="text" value={form.data.period} onChange={(event) => form.setData('period', event.target.value)} placeholder="2023" required />
                </label>
                <label className="field">
                    <span className="field__label">Ordre</span>
                    <input type="number" min="0" value={form.data.sort} onChange={(event) => form.setData('sort', event.target.value)} />
                </label>
                <label className="field field--full">
                    <span className="field__label">Description</span>
                    <textarea rows="3" value={form.data.description} onChange={(event) => form.setData('description', event.target.value)} />
                </label>
            </div>
            <div className="adminForm__footer">
                <button type="button" className="btn btn--ghost" onClick={onClose}>Annuler</button>
                <button type="submit" className="btn btn--primary" disabled={form.processing}>{item ? 'Enregistrer' : 'Ajouter'}</button>
            </div>
        </form>
    );
}

function SkillForm({ item, onClose }) {
    const form = useForm({
        name: item?.name || '',
        level: item?.level || 'Intermédiaire',
        category: item?.category || 'Frontend',
        sort: item?.sort ?? 0,
    });

    function submit(event) {
        event.preventDefault();
        const options = { preserveScroll: true, onSuccess: onClose };
        if (item) {
            form.put(`/admin/journey/skills/${item.id}`, options);
        } else {
            form.post('/admin/journey/skills', options);
        }
    }

    return (
        <form className="adminForm" onSubmit={submit}>
            <div className="formGrid">
                <label className="field">
                    <span className="field__label">Compétence *</span>
                    <input type="text" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} required />
                </label>
                <label className="field">
                    <span className="field__label">Niveau *</span>
                    <select value={form.data.level} onChange={(event) => form.setData('level', event.target.value)}>
                        <option>Débutant</option>
                        <option>Amateur</option>
                        <option>Intermédiaire</option>
                        <option>Avancé</option>
                        <option>Expert</option>
                    </select>
                </label>
                <label className="field">
                    <span className="field__label">Catégorie *</span>
                    <select value={form.data.category} onChange={(event) => form.setData('category', event.target.value)}>
                        <option>Frontend</option>
                        <option>Backend</option>
                        <option>Mobile</option>
                        <option>Données & outils</option>
                        <option>Design</option>
                    </select>
                </label>
                <label className="field">
                    <span className="field__label">Ordre</span>
                    <input type="number" min="0" value={form.data.sort} onChange={(event) => form.setData('sort', event.target.value)} />
                </label>
            </div>
            <div className="adminForm__footer">
                <button type="button" className="btn btn--ghost" onClick={onClose}>Annuler</button>
                <button type="submit" className="btn btn--primary" disabled={form.processing}>{item ? 'Enregistrer' : 'Ajouter'}</button>
            </div>
        </form>
    );
}

export default function JourneyIndex({ experiences, educations, skills }) {
    const [modal, setModal] = useState(null);

    function destroy(type, item) {
        if (window.confirm('Supprimer cet élément ?')) {
            const routes = {
                experience: `/admin/journey/experiences/${item.id}`,
                education: `/admin/journey/educations/${item.id}`,
                skill: `/admin/journey/skills/${item.id}`,
            };
            router.delete(routes[type], { preserveScroll: true });
        }
    }

    const renderModal = () => {
        if (!modal) {
            return null;
        }

        const { type, item } = modal;
        if (type === 'experience') {
            return <ExperienceForm key={item?.id || 'new-exp'} item={item} onClose={() => setModal(null)} />;
        }
        if (type === 'education') {
            return <EducationForm key={item?.id || 'new-edu'} item={item} onClose={() => setModal(null)} />;
        }
        return <SkillForm key={item?.id || 'new-skill'} item={item} onClose={() => setModal(null)} />;
    };

    const titles = {
        experience: 'une expérience',
        education: 'une formation',
        skill: 'une compétence',
    };

    return (
        <AdminLayout
            title="Parcours & compétences"
            subtitle="Tenez à jour votre CV en ligne : expériences, formations et compétences."
        >
            <section className="adminPanel">
                <header className="adminPanel__header">
                    <div>
                        <h2>Expériences</h2>
                        <p>{experiences.length} élément(s).</p>
                    </div>
                    <button type="button" className="btn btn--primary btn--small" onClick={() => setModal({ type: 'experience', item: null })}>
                        <i className="ti ti-plus" aria-hidden="true" /> Ajouter
                    </button>
                </header>

                <div className="adminList">
                    {experiences.map((experience) => (
                        <article className="adminList__item" key={experience.id}>
                            <div>
                                <span className="adminList__meta">{experience.period}</span>
                                <strong>{experience.role}</strong>
                                <em>{experience.company}</em>
                                {experience.description ? <p>{experience.description}</p> : null}
                            </div>
                            <div className="dataTable__actions">
                                <button type="button" className="iconBtn" onClick={() => setModal({ type: 'experience', item: experience })} title="Modifier">
                                    <i className="ti ti-pencil" aria-hidden="true" />
                                </button>
                                <button type="button" className="iconBtn iconBtn--danger" onClick={() => destroy('experience', experience)} title="Supprimer">
                                    <i className="ti ti-trash" aria-hidden="true" />
                                </button>
                            </div>
                        </article>
                    ))}
                    {!experiences.length ? <p className="emptyState">Aucune expérience.</p> : null}
                </div>
            </section>

            <section className="adminPanel">
                <header className="adminPanel__header">
                    <div>
                        <h2>Formations</h2>
                        <p>{educations.length} élément(s).</p>
                    </div>
                    <button type="button" className="btn btn--primary btn--small" onClick={() => setModal({ type: 'education', item: null })}>
                        <i className="ti ti-plus" aria-hidden="true" /> Ajouter
                    </button>
                </header>

                <div className="adminList">
                    {educations.map((education) => (
                        <article className="adminList__item" key={education.id}>
                            <div>
                                <span className="adminList__meta">{education.period}</span>
                                <strong>{education.degree}</strong>
                                <em>{education.school}</em>
                                {education.description ? <p>{education.description}</p> : null}
                            </div>
                            <div className="dataTable__actions">
                                <button type="button" className="iconBtn" onClick={() => setModal({ type: 'education', item: education })} title="Modifier">
                                    <i className="ti ti-pencil" aria-hidden="true" />
                                </button>
                                <button type="button" className="iconBtn iconBtn--danger" onClick={() => destroy('education', education)} title="Supprimer">
                                    <i className="ti ti-trash" aria-hidden="true" />
                                </button>
                            </div>
                        </article>
                    ))}
                    {!educations.length ? <p className="emptyState">Aucune formation.</p> : null}
                </div>
            </section>

            <section className="adminPanel">
                <header className="adminPanel__header">
                    <div>
                        <h2>Compétences</h2>
                        <p>{skills.length} élément(s).</p>
                    </div>
                    <button type="button" className="btn btn--primary btn--small" onClick={() => setModal({ type: 'skill', item: null })}>
                        <i className="ti ti-plus" aria-hidden="true" /> Ajouter
                    </button>
                </header>

                <div className="skillAdminGrid">
                    {skills.map((skill) => (
                        <article className={`skillAdmin ${skill.is_visible ? '' : 'is-hidden'}`} key={skill.id}>
                            <div>
                                <strong>{skill.name}</strong>
                                <span>{skill.category} · {skill.level}</span>
                            </div>
                            <div className="dataTable__actions">
                                <button
                                    type="button"
                                    className={`btn btn--small btn--publish ${skill.is_visible ? 'btn--ghost' : 'btn--primary'}`}
                                    onClick={() => router.post(`/admin/journey/skills/${skill.id}/toggle-visible`, {}, { preserveScroll: true })}
                                    title={skill.is_visible ? 'Masquer du site' : 'Afficher sur le site'}
                                >
                                    <i className={`ti ${skill.is_visible ? 'ti-eye-off' : 'ti-eye'}`} aria-hidden="true" />
                                    {skill.is_visible ? 'Masquer' : 'Afficher'}
                                </button>
                                <button type="button" className="iconBtn" onClick={() => setModal({ type: 'skill', item: skill })} title="Modifier">
                                    <i className="ti ti-pencil" aria-hidden="true" />
                                </button>
                                <button type="button" className="iconBtn iconBtn--danger" onClick={() => destroy('skill', skill)} title="Supprimer">
                                    <i className="ti ti-trash" aria-hidden="true" />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <AdminModal
                open={modal !== null}
                title={modal ? `${modal.item ? 'Modifier' : 'Ajouter'} ${titles[modal.type]}` : ''}
                onClose={() => setModal(null)}
                wide
            >
                {renderModal()}
            </AdminModal>
        </AdminLayout>
    );
}
